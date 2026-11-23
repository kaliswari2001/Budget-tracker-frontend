import React, { useState } from "react";
import { Mic, MicOff, Volume2 } from "lucide-react";
import { useBudget } from "../context/BudgetContext";

const VoiceTransaction = () => {
  const { addTransaction } = useBudget();

  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessage(
        "Speech Recognition is not supported in this browser."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.start();
    setListening(true);
    setMessage("Listening... Speak now 🎤");

    recognition.onresult = async (event) => {
      const text =
        event.results[0][0].transcript.toLowerCase();

      setMessage(`You said: "${text}"`);

      await processVoiceCommand(text);
    };

    recognition.onerror = () => {
      setListening(false);
      setMessage("Could not understand your voice.");
    };

    recognition.onend = () => {
      setListening(false);
    };
  };

  const processVoiceCommand = async (text) => {
    const amountMatch = text.match(/\d+(?:,\d+)?/);

    if (!amountMatch) {
      setMessage(
        "Please say an amount. Example: Add expense 500 food"
      );
      return;
    }

    const amount = Number(
      amountMatch[0].replace(",", "")
    );

    if (amount <= 0) {
      setMessage("Please say a valid amount.");
      return;
    }

    const isIncome =
      text.includes("income") ||
      text.includes("salary") ||
      text.includes("received") ||
      text.includes("earning");

    const type = isIncome ? "income" : "expense";

    let category = "Other";

    if (text.includes("food") || text.includes("grocery")) {
      category = "Food";
    } else if (text.includes("shopping")) {
      category = "Shopping";
    } else if (
      text.includes("transport") ||
      text.includes("petrol") ||
      text.includes("travel")
    ) {
      category = "Transport";
    } else if (
      text.includes("bill") ||
      text.includes("electricity") ||
      text.includes("rent")
    ) {
      category = "Bills";
    } else if (
      text.includes("movie") ||
      text.includes("entertainment")
    ) {
      category = "Entertainment";
    } else if (
      text.includes("medicine") ||
      text.includes("hospital")
    ) {
      category = "Health";
    } else if (text.includes("education") || text.includes("school")) {
      category = "Education";
    }

    let name = "Voice Transaction";

    if (text.includes("salary")) {
      name = "Salary";
    } else if (text.includes("grocery")) {
      name = "Groceries";
    } else if (text.includes("rent")) {
      name = "House Rent";
    } else if (text.includes("petrol")) {
      name = "Petrol";
    } else if (text.includes("shopping")) {
      name = "Shopping";
    } else if (text.includes("food")) {
      name = "Food";
    }

    try {
      await addTransaction({
        name,
        category,
        amount,
        date: new Date().toISOString().split("T")[0],
        type,
      });

      setMessage(
        `${type === "income" ? "Income" : "Expense"} ₹${amount} added successfully!`
      );

      speak(
        `${type === "income" ? "Income" : "Expense"} of ${amount} rupees added successfully`
      );
    } catch (error) {
      console.error("Voice Transaction Error:", error);
      setMessage("Transaction could not be added. Please try again.");
    }
  };

  const speak = (text) => {
    if ("speechSynthesis" in window) {
      const speech = new SpeechSynthesisUtterance(text);

      speech.lang = "en-IN";
      speech.rate = 0.9;

      window.speechSynthesis.speak(speech);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm">

      <div className="flex items-center gap-3 mb-4">

        <div className="p-3 rounded-xl bg-purple-100 text-purple-600">
          <Volume2 size={22} />
        </div>

        <div>
          <h2 className="font-bold text-gray-800">
            Voice Transaction
          </h2>

          <p className="text-sm text-gray-500">
            Add transactions using your voice
          </p>
        </div>

      </div>

      <button
        onClick={startListening}
        disabled={listening}
        className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl text-white font-semibold transition ${
          listening
            ? "bg-pink-500 animate-pulse"
            : "bg-gradient-to-r from-purple-600 to-pink-500 hover:scale-[1.02]"
        }`}
      >
        {listening ? (
          <>
            <MicOff size={22} />
            Listening...
          </>
        ) : (
          <>
            <Mic size={22} />
            Start Voice Input
          </>
        )}
      </button>

      {message && (
        <p className="text-sm text-center text-gray-600 mt-4">
          {message}
        </p>
      )}

      <div className="mt-4 p-4 bg-purple-50 rounded-xl">

        <p className="text-xs font-semibold text-purple-700 mb-2">
          Try saying:
        </p>

        <p className="text-sm text-gray-600">
          "Add expense 500 food"
        </p>

        <p className="text-sm text-gray-600">
          "Add income 50000 salary"
        </p>

        <p className="text-sm text-gray-600">
          "Add expense 200 petrol"
        </p>

      </div>

    </div>
  );
};

export default VoiceTransaction;