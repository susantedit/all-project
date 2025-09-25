import pyautogui 
import time
#install this 
#this for textt
annoyingText = input("Enter the text :")
#this for how many text
annoyingCount = int(input("Enter the numbers :"))
# for delay
time.sleep(5)

#the llopp
for i in  range(0,annoyingCount):
    pyautogui.typewrite(annoyingText)
    pyautogui.press("enter")
  
  