import pyautogui , time , sleep
#for taking text 
annoyingText = input("Enter the text :")
# for number of spam
annoyingCount = int(input("Enter the number of times to spam :"))

#for delay

sleep(5)

#for running the program in loop
for i in range(0,annoyingCount):
    pyatuogui.typewrite("annoyingText")
    pyautogui.press("enter")