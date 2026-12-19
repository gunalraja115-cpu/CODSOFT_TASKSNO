
from flask import Flask, render_template, request, send_from_directory
from transformers import pipeline
from PIL import Image
from werkzeug.utils import secure_filename
import os
import uuid

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = 8 * 1024 * 1024

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}

print("Loading Image Captioning AI Model...")

caption_model = pipeline(
    "image-to-text",
    model="Salesforce/blip-image-captioning-base",
    device=-1
)

print("AI Model Loaded Successfully!")


def allowed_file(filename):
    return (
        "." in filename and
        filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS
    )


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/caption", methods=["POST"])
def generate_caption():

    if "image" not in request.files:
        return render_template(
            "index.html",
            error="Please select an image."
        )

    file = request.files["image"]

    if file.filename == "":
        return render_template(
            "index.html",
            error="No image selected."
        )

    if not allowed_file(file.filename):
        return render_template(
            "index.html",
            error="Please upload JPG, JPEG, PNG or WEBP."
        )

    filename = secure_filename(file.filename)

    unique_name = str(uuid.uuid4()) + "_" + filename

    image_path = os.path.join(
        app.config["UPLOAD_FOLDER"],
        unique_name
    )

    try:
        file.save(image_path)

        image = Image.open(image_path).convert("RGB")

        result = caption_model(image)

        caption = result[0]["generated_text"]

        return render_template(
            "index.html",
            caption=caption,
            image_filename=unique_name
        )

    except Exception as e:

        return render_template(
            "index.html",
            error="Unable to generate caption. Please try another image."
        )


@app.route("/uploads/<filename>")
def uploaded_file(filename):
    return send_from_directory(
        app.config["UPLOAD_FOLDER"],
        filename
    )


if __name__ == "__main__":
    app.run(debug=True)
