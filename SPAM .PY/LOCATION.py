import phonenumbers
from phonenumbers import geocoder 

phone1= phonenumbers.parse("+8801732979232")



print("n\ Phone number location is\n")
print(geocoder.description_for_number(phone1,"en"))
