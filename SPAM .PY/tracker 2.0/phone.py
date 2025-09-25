import tkinter 
import tkintermapview 
import phonenumbers
import opencage

from phonenumbers import geocoder
from phonenumbers import carrier
from key import key
from tkinter import*
from tkinter import messagebox
from opencage.geocoder import OpenCageGeocode
from tkinter.ttk import *

root = tkinter.Tk()
root.geometry("550x550")

label1 = Label(text="phone Number Tracker")
label1.pack()

def getResult():
    num = number.get("1.0", END)
    try:
        num1 = phonenumbers.parse(num)
    except:
        messagebox.showinfo("Error", "Number box is empty or the input is not numeric !!")
        return  # Prevent crash on invalid input

    location = geocoder.description_for_number(num1, "en")
    service_provider = carrier.name_for_number(num1, "en")

    ocg = OpenCageGeocode(key)
    query = str(location)
    results = ocg.geocode(query)

    lat = results[0]['geometry']['lat']
    lng = results[0]['geometry']['lng']

    # Get address components safely
    components = results[0]['components']
    road = components.get('road', 'N/A')
    city = components.get('city', components.get('town', 'N/A'))
    postcode = components.get('postcode', 'N/A')

    my_label = LabelFrame(root)
    my_label.pack(pady=20)
    map_widget = tkintermapview.TkinterMapView(my_label, width=550, height=550, corner_radius=0)

    map_widget.set_position(lat, lng)
    map_widget.set_marker(lat, lng, text="phone Location")
    map_widget.set_zoom(10)
    map_widget.place(relx=0.5, rely=0.5, anchor=tkinter.CENTER)
    map_widget.pack()

    result.insert(END , " The country of this location is :" + location)
    result.insert(END , "\n The sim card using this number is :" + service_provider)
    result.insert(END , "\n Latitude is :" + str(lat))
    result.insert(END , "\n Longitude is :" + str(lng))
    result.insert(END , "\n Street Address is :" + road)
    result.insert(END , "\n City is :" + city)
    result.insert(END , "\n Postal code is :" + postcode)

number = Text(height=1)
number.pack()

style = Style()
style.configure("TButton", font=("calibri",20,'bold'), borderwidth="4")
style.map("TButton",
          foreground=[('active', "!disabled", 'green')],
          background=[('active', 'black')])
button = Button(text="Search...", command=getResult)
button.pack(pady = 10 , padx = 100)

result = Text(height=7)
result.pack()

root.mainloop()
