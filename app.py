# Add role selection on registration and create default admin and agent accounts if none exist
from flask import Flask, render_template, request, redirect, session, url_for, flash
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime
import logging

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///quickdesk.db'
app.config['SECRET_KEY'] = 'secret'
db = SQLAlchemy(app)

ROLES = ('user', 'agent', 'admin')

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    role = db.Column(db.String(10), default='user')

class Ticket(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    subject = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(50))
    status = db.Column(db.String(20), default='Open')
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    comments = db.relationship('Comment', backref='ticket', lazy=True)

class Comment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.Text, nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    ticket_id = db.Column(db.Integer, db.ForeignKey('ticket.id'))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Category(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), unique=True, nullable=False)

def send_email(to, subject, body):
    logging.info(f"(Email skipped) To: {to}, Subject: {subject}, Body: {body}")

@app.route('/')
def index():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    user = User.query.get(session['user_id'])
    category_filter = request.args.get('category')
    status_filter = request.args.get('status')
    search = request.args.get('search')
    query = Ticket.query
    if user.role not in ['agent', 'admin']:
        query = query.filter_by(user_id=user.id)
    if category_filter:
        query = query.filter_by(category=category_filter)
    if status_filter:
        query = query.filter_by(status=status_filter)
    if search:
        query = query.filter(Ticket.subject.contains(search))
    tickets = query.order_by(Ticket.updated_at.desc()).all()
    return render_template('dashboard.html', tickets=tickets, user=user)

@app.route('/register', methods=['GET','POST'])
def register():
    if request.method == 'POST':
        username = request.form['username']
        password = generate_password_hash(request.form['password'])
        role = request.form.get('role', 'user')
        user = User(username=username, password=password, role=role)
        db.session.add(user)
        db.session.commit()
        return redirect(url_for('login'))
    return render_template('register.html', roles=ROLES)

@app.route('/login', methods=['GET','POST'])
def login():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        user = User.query.filter_by(username=username).first()
        if user and check_password_hash(user.password, password):
            session['user_id'] = user.id
            return redirect(url_for('index'))
        flash('Invalid credentials')
    return render_template('login.html')

@app.route('/create_ticket', methods=['GET','POST'])
def create_ticket():
    if request.method == 'POST':
        subject = request.form['subject']
        description = request.form['description']
        category = request.form.get('category', 'General')
        ticket = Ticket(subject=subject, description=description, category=category, user_id=session['user_id'])
        db.session.add(ticket)
        db.session.commit()
        user = User.query.get(session['user_id'])
        send_email(user.username, 'Ticket Created', f'Ticket "{subject}" created successfully.')
        return redirect(url_for('index'))
    categories = Category.query.all()
    return render_template('create_ticket.html', categories=categories)

@app.route('/ticket/<int:id>', methods=['GET','POST'])
def ticket_detail(id):
    ticket = Ticket.query.get_or_404(id)
    if request.method == 'POST':
        content = request.form['content']
        comment = Comment(content=content, user_id=session['user_id'], ticket_id=id)
        db.session.add(comment)
        db.session.commit()
        send_email(ticket.user.username, 'New Comment', f'New comment on ticket {ticket.subject}')
        return redirect(url_for('ticket_detail', id=id))
    comments = Comment.query.filter_by(ticket_id=id).all()
    return render_template('ticket_detail.html', ticket=ticket, comments=comments)

@app.route('/update_ticket/<int:id>', methods=['GET','POST'])
def update_ticket(id):
    ticket = Ticket.query.get_or_404(id)
    user = User.query.get(session['user_id'])
    if user.role not in ['agent', 'admin']:
        return "Unauthorized"
    if request.method == 'POST':
        ticket.status = request.form['status']
        db.session.commit()
        ticket_owner = User.query.get(ticket.user_id)
        if ticket_owner:
            send_email(ticket_owner.username, 'Ticket Status Updated', f'Ticket {ticket.subject} status changed to {ticket.status}')
        return redirect(url_for('index'))
    return render_template('update_ticket.html', ticket=ticket)

@app.route('/categories', methods=['GET','POST'])
def manage_categories():
    user = User.query.get(session['user_id'])
    if user.role != 'admin':
        return "Unauthorized"
    if request.method == 'POST':
        name = request.form['name']
        category = Category(name=name)
        db.session.add(category)
        db.session.commit()
        return redirect(url_for('manage_categories'))
    categories = Category.query.all()
    return render_template('categories.html', categories=categories)

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('login'))

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        # Create default admin and agent if not exist
        if not User.query.filter_by(role='admin').first():
            admin = User(username='admin', password=generate_password_hash('admin123'), role='admin')
            db.session.add(admin)
        if not User.query.filter_by(role='agent').first():
            agent = User(username='agent', password=generate_password_hash('agent123'), role='agent')
            db.session.add(agent)
        db.session.commit()
    app.run(debug=True)
