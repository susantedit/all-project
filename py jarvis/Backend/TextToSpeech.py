import pygame
import random
import asyncio
import edge_tts
import os
from dotenv import dotenv_values


# Load environment variables
env_vars = dotenv_values(".env")
AssistantVoice = env_vars.get("AssistantVoice")  # Fetch the AssistantVoice variable

# Async function to convert text to audio file
async def TextToAudioFle(text) -> None:
    file_path = r"Data\speech.mp3"

    if os.path.exists(file_path):  # Check if the file exists
        os.remove(file_path)  # Remove the file if it exists
    communicate = edge_tts.Communicate(text, AssistantVoice, pitch="+5Hz", rate="+13%")  # Create TTS communication
    await communicate.save(r"Data\speech.mp3")  # Save the audio output

# Function to play the generated TTS audio
def TTS(Text, func=lambda r=None: True):
    try:
        asyncio.run(TextToAudioFle(Text))  # Run the async TTS generator
        pygame.mixer.init()  # Initialize the mixer
        pygame.mixer.music.load(r"Data\speech.mp3")  # Load the generated audio
        pygame.mixer.music.play()  # Play the audio

        while pygame.mixer.music.get_busy():  # While audio is playing
            if func() == False:  # If a stopping condition is met
                break
            pygame.time.Clock().tick(10)  # Limit the loop speed
        return True
    except Exception as e:
        print(f"Error in TTS: {e}")
    finally:
        try:
            func(False)  # Call the stopping function if provided
            pygame.mixer.music.stop()  # Stop the music
            pygame.mixer.quit()  # Quit the mixer
        except Exception as e:
            print(f"Error in finally block: {e}")

# Function to handle text-to-speech processing
def TextToSpeech(Text, func=lambda r=None: True):
    Data = str(Text).split(".")  # Split the text into sentences

    # List of responses to be used for long texts
    responses = [
        "The rest of the result has been printed to the chat screen, kindly check it out sir.",
        "The rest of the text is now on the chat screen, sir, please check it.",
        "You can see the rest of the text on the chat screen, sir.",
        "The remaining part of the text is now on the chat screen, sir.",
        "Sir, you'll find more text on the chat screen for you to see.",
        "The rest of the answer is now on the chat screen, sir.",
        "Sir, please look at the chat screen, the rest of the answer is there.",
        "You'll find the complete answer on the chat screen, sir.",
        "The next part of the text is on the chat screen, sir.",
        "Sir, please check the chat screen for more information.",
        "There's more text on the chat screen for you, sir.",
        "Sir, take a look at the chat screen for additional text.",
        "You'll find more to read on the chat screen, sir.",
        "Sir, check the chat screen for the rest of the text.",
        "The chat screen has the rest of the text, sir.",
        "There's more to see on the chat screen, sir, please look.",
        "Sir, the chat screen holds the continuation of the text.",
        "You'll find the complete answer on the chat screen, kindly check it out sir.",
        "Please review the chat screen for the rest of the text, sir.",
        "Sir, look at the chat screen for the complete answer."
    ]

    # Check if the text is long
    if len(Data) > 4 and len(Text) >= 250:  # Check for long texts
        TTS("".join(Data[0:2]) + "." + random.choice(responses), func)  # Play the first two sentences and a response
    else:
        TTS(Text, func)  # Play the entire text if it's short

# Main loop to take user input and process it
if __name__ == "__main__":
    while True:
        TextToSpeech(input("Enter the text: "))