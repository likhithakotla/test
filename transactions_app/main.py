from fastapi import FastAPI, Depends
from sqlalchemy import create_engine, Column, Integer, Float, BigInteger, TIMESTAMP, text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from fastapi.middleware.cors import CORSMiddleware

# ✅ Initialize FastAPI app FIRST
app = FastAPI()

# ✅ Add CORS middleware AFTER app is created
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3001"],  # React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------------
# DATABASE CONNECTION SETUP
# ----------------------------
DATABASE_URL = "postgresql://postgres:4486@localhost:5432/test1"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# ----------------------------
# DATABASE MODEL
# ----------------------------
class Transaction(Base):
    __tablename__ = "transaction"
    id = Column(Integer, primary_key=True, index=True)
    date = Column(TIMESTAMP, nullable=False)
    amount = Column(Float, nullable=False)
    card = Column(BigInteger, nullable=False)
    id_merchant = Column(Integer, nullable=False)

# ----------------------------
# DEPENDENCY
# ----------------------------
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ----------------------------
# API ENDPOINTS
# ----------------------------

@app.get("/transactions")
def get_transactions(db: Session = Depends(get_db)):
    records = db.query(Transaction).limit(50).all()
    return [
        {
            "id": r.id,
            "date": r.date.isoformat() if r.date else None,
            "amount": r.amount,
            "card": r.card,
            "id_merchant": r.id_merchant,
        }
        for r in records
    ]

@app.get("/transactions/summary")
def get_summary(db: Session = Depends(get_db)):
    result = db.execute(text("""
        SELECT card, SUM(amount) as total_spent, COUNT(*) as txn_count
        FROM transaction
        GROUP BY card
        ORDER BY total_spent DESC
        LIMIT 10;
    """)).fetchall()
    return [dict(row._mapping) for row in result]

@app.get("/transactions/trend")
def trend(db: Session = Depends(get_db)):
    result = db.execute(text("""
        SELECT date::date as day, SUM(amount) as daily_spent
        FROM transaction
        GROUP BY day
        ORDER BY day;
    """)).fetchall()
    return [dict(row._mapping) for row in result]
