from flask import Flask, request, jsonify
from flask_cors import CORS
import wikipedia
import re

app = Flask(__name__)
CORS(app)

# Load and preprocess Mickey Mouse content
try:
    MICKEY_TEXT = wikipedia.page("Mickey Mouse").content
except:
    MICKEY_TEXT = "Mickey Mouse is a cartoon character created by The Walt Disney Company."

# Split the content into paragraphs
PARAGRAPHS = MICKEY_TEXT.split('\n\n')
GREETINGS = ["hi", "hlo", "hello", "hey", "good morning", "good afternoon", "good evening", "how are you", "what's up"]

@app.route('/ask', methods=['POST'])
def ask():
    data = request.get_json()
    question = data.get("question", "").strip().lower()

    if not question:
        return jsonify({"error": "No question provided"}), 400

    # Handle greetings
    if any(greet in question for greet in GREETINGS):
        return jsonify({"answer": "Hey, Mickey here! How can I help you today?"})

    # Special case: direct Mickey definition
    if question in ["what is mickey mouse", "who is mickey mouse"]:
        return jsonify({"answer": "Mickey Mouse is a cartoon character created by The Walt Disney Company."})

    # Extract keywords
    keywords = re.findall(r'\b\w+\b', question)
    keywords = [word for word in keywords if len(word) > 3][:5]

    # Score paragraphs
    best_match = ""
    best_score = 0
    for para in PARAGRAPHS:
        score = sum(1 for word in keywords if word in para.lower())
        if score > best_score:
            best_score = score
            best_match = para

    if best_score == 0:
        return jsonify({"answer": "Sorry, I couldn't find anything relevant in the Mickey Mouse Wikipedia article."})
    else:
        # Find best-matching sentence in the best paragraph
        sentences = re.split(r'(?<=[.!?]) +', best_match.strip())
        best_sentence = ""
        max_score = 0
        for sentence in sentences:
            score = sum(1 for word in keywords if word in sentence.lower())
            if score > max_score:
                max_score = score
                best_sentence = sentence

        return jsonify({"answer": best_sentence if best_sentence else sentences[0]})


if __name__ == '__main__':
    app.run(debug=True)
