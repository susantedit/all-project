import pyttsx3
import speech_recognition as sr
import eel
import time
from engine.features import *
def speak(text):
    text = str(text)
    engine = pyttsx3.init('sapi5')
    voices = engine.getProperty('voices') 
    engine.setProperty('voice', voices[0].id)
    engine.setProperty('rate', 174)
    eel.DisplayMessage(text)
    engine.say(text)
    eel.receiverText(text)
    engine.runAndWait()


def takecommand():

    r = sr.Recognizer()

    with sr.Microphone() as source:
        print('listening....')
        eel.DisplayMessage('listening....')
        r.pause_threshold = 1
        r.adjust_for_ambient_noise(source)
        
        audio = r.listen(source, 10, 6)

    try:
        print('recognizing')
        eel.DisplayMessage('recognizing....')
        query = r.recognize_google(audio, language='en-in')
        print(f"user said: {query}")
        eel.DisplayMessage(query)
        time.sleep(2)
       
    except Exception as e:
        return ""
    
    return query.lower()

@eel.expose
def allCommands(message=1):

    if message == 1:
        query = takecommand()
        print(query)
        eel.senderText(query)
    else:
        query = message
        eel.senderText(query)
    try:

        if "open" in query:
            from engine.features import openCommand
            openCommand(query)
        elif "on youtube" in query:
            from engine.features import PlayYoutube
            PlayYoutube(query)
        
        elif "send message" in query or "phone call" in query or "video call" in query:
            from engine.features import findContact, whatsApp, makeCall, sendMessage
            contact_no, name = findContact(query)
            if(contact_no != 0):
                speak("Which mode you want to use whatsapp or mobile")
                preferance = takecommand()
                print(preferance)

                if "mobile" in preferance:
                    if "send message" in query or "send sms" in query: 
                        speak("what message to send")
                        message = takecommand()
                        sendMessage(message, contact_no, name)
                    elif "phone call" in query:
                        makeCall(name, contact_no)
                    else:
                        speak("please try again")
                elif "whatsapp" in preferance:
                    message = ""
                    if "send message" in query:
                        message = 'message'
                        speak("what message to send")
                        query = takecommand()
                                        
                    elif "phone call" in query:
                        message = 'call'
                    else:
                        message = 'video call'
                                        
                    whatsApp(contact_no, query, message, name)

        else:
            from engine.features import chatBot
            chatBot(query)
    except:
        print("error")
    
    eel.ShowHood()
    



# def main():
#     while True:
#         command = input("Enter command: ").strip().lower()
#         if command == "shutdown":
#             confirm = input("Are you sure you want to shut down? (yes/no): ").strip().lower()
#             if confirm == "yes":
#                 print("Shutting down the PC...")
#                 shutdown_pc()
#                 break
#             else:
#                 print("Shutdown cancelled.")
#         elif command == "restart":
#             confirm = input("Are you sure you want to restart? (yes/no): ").strip().lower()
#             if confirm == "yes":
#                 print("Restarting the PC...")
#                 restart_pc()
#                 break
#             else:
#                 print("Restart cancelled.")
#         elif command == "sleep":
#             confirm = input("Are you sure you want to put the PC to sleep? (yes/no): ").strip().lower()
#             if confirm == "yes":
#                 print("Putting the PC to sleep...")
#                 sleep_pc()
#                 break
#             else:
#                 print("Sleep cancelled.")
#         else:
#             print("Unknown command.")

def handle_command(command):
    if command.startswith("send email"):
        # Example: send email to someone@example.com subject Hello
        parts = command.split(" ")
        recipient = parts[3]
        subject = parts[5]
        print("Enter your email message:")
        body = input()
        send_email(recipient, subject, body)
        print("Email sent.")

    elif command.startswith("add calendar event"):
        # Example: add calendar event Meeting at 2025-06-15 10:00
        event_name = command.split("event ")[1].split(" at ")[0]
        event_time = command.split(" at ")[1]
        add_calendar_event(event_name, event_time)
        print("Calendar event added.")

    elif command.startswith("set reminder"):
        # Example: set reminder Buy milk at 2025-06-15 09:00
        reminder_text = command.split("reminder ")[1].split(" at ")[0]
        remind_at = command.split(" at ")[1]
        set_reminder(reminder_text, remind_at)
        print("Reminder set.")

    elif command.startswith("create folder"):
        # Example: create folder C:\Users\user\Desktop\NewFolder
        folder_path = command.split("folder ")[1]
        create_folder(folder_path)
        print("Folder created.")

    elif command.startswith("move file"):
        # Example: move file C:\path\to\file.txt to C:\new\path\file.txt
        src = command.split("file ")[1].split(" to ")[0]
        dst = command.split(" to ")[1]
        move_file(src, dst)
        print("File moved.")

    else:
        print("Unknown command.")