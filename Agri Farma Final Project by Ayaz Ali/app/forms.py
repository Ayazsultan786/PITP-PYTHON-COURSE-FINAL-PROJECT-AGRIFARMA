from flask_wtf import FlaskForm
from flask_wtf.file import FileField, FileAllowed
from wtforms import StringField, TextAreaField, DecimalField, SelectField, BooleanField, SubmitField
from wtforms.validators import DataRequired, Length, NumberRange

class ProductForm(FlaskForm):
    name = StringField('Product Name', validators=[DataRequired(), Length(min=2, max=200)])
    description = TextAreaField('Description', validators=[DataRequired()])
    price = DecimalField('Price', validators=[DataRequired(), NumberRange(min=0)])
    category = SelectField('Category', choices=[
        ('fruits', 'Fruits'),
        ('vegetables', 'Vegetables'),
        ('grains', 'Grains'),
        ('dairy', 'Dairy'),
        ('meat', 'Meat'),
        ('other', 'Other')
    ], validators=[DataRequired()])
    image = FileField('Product Image', validators=[FileAllowed(['jpg', 'png', 'jpeg'], 'Images only!')])
    in_stock = BooleanField('In Stock')
    is_active = BooleanField('Active')
    is_featured = BooleanField('Featured')
    submit = SubmitField('Add Product')

class ConsultantRegistrationForm(FlaskForm):
    expertise_area = StringField('Expertise Area', validators=[DataRequired(), Length(min=2, max=200)])
    experience_years = DecimalField('Years of Experience', validators=[DataRequired(), NumberRange(min=0)])
    bio = TextAreaField('Biography', validators=[DataRequired()])
    submit = SubmitField('Register as Consultant')

class ForumThreadForm(FlaskForm):
    title = StringField('Thread Title', validators=[DataRequired(), Length(min=5, max=200)])
    content = TextAreaField('Content', validators=[DataRequired()])
    category = SelectField('Category', coerce=int, validators=[DataRequired()]) # Will be populated dynamically
    submit = SubmitField('Create Thread')
