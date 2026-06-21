from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import models
import schemas

from database import engine, Base, get_db

Base.metadata.create_all(bind=engine)

app = FastAPI(title="E-Commerce API")

# CORS FIX
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# HOME
@app.get("/")
def home():
    return {"message": "E-Commerce Backend Running"}


# REGISTER
@app.post("/register")
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):

    existing = db.query(models.User).filter(
        models.User.username == user.username
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Username already exists"
        )

    new_user = models.User(
        username=user.username,
        password=user.password,
        role=user.role
    )

    db.add(new_user)
    db.commit()

    return {"message": "Registration Successful"}


# LOGIN
@app.post("/login")
def login(user: schemas.UserCreate, db: Session = Depends(get_db)):

    found = db.query(models.User).filter(
        models.User.username == user.username,
        models.User.password == user.password
    ).first()

    if not found:
        raise HTTPException(
            status_code=401,
            detail="Invalid Credentials"
        )

    return {
        "message": "Login Successful",
        "role": found.role
    }


# ADD PRODUCT
@app.post("/products")
def add_product(
    product: schemas.ProductCreate,
    db: Session = Depends(get_db)
):

    new_product = models.Product(
        name=product.name,
        description=product.description,
        price=product.price
    )

    db.add(new_product)
    db.commit()

    return {"message": "Product Added Successfully"}


# GET PRODUCTS
@app.get("/products")
def get_products(db: Session = Depends(get_db)):
    return db.query(models.Product).all()


# DELETE PRODUCT
@app.delete("/products/{product_id}")
def delete_product(
    product_id: int,
    db: Session = Depends(get_db)
):

    product = db.query(models.Product).filter(
        models.Product.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product Not Found"
        )

    db.delete(product)
    db.commit()

    return {"message": "Product Deleted"}


# PLACE ORDER
@app.post("/orders")
def place_order(
    order: schemas.OrderCreate,
    db: Session = Depends(get_db)
):

    new_order = models.Order(
        username=order.username,
        product_name=order.product_name,
        quantity=order.quantity,
        total_price=order.total_price
    )

    db.add(new_order)
    db.commit()

    return {"message": "Order Placed Successfully"}


# GET ORDERS
@app.get("/orders")
def get_orders(db: Session = Depends(get_db)):
    return db.query(models.Order).all()