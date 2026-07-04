import pandas as pd

def load_data():
    data = [
        {"id": 1, "type": "Garbage", "status": "Pending"},
        {"id": 2, "type": "Plastic", "status": "Resolved"},
        {"id": 3, "type": "Drainage", "status": "Pending"},
        {"id": 4, "type": "Garbage", "status": "Pending"},
    ]
    return pd.DataFrame(data)

def get_summary():
    df = load_data()

    summary = {
        "total_complaints": len(df),
        "pending": len(df[df["status"] == "Pending"]),
        "resolved": len(df[df["status"] == "Resolved"]),
        "top_issue": df["type"].value_counts().idxmax()
    }

    return summary


if __name__ == "__main__":
    print(get_summary())