# run.py
from app import create_app

app = create_app()

if __name__ == "__main__":
    # You may set debug/config mode via environment or here directly
    app.run(debug=True)
