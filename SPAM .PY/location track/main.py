
import phonenumbers
import opencage
import folium
from key import numbers
from phonenumbers import geocoder
from phonenumbers import carrier
from opencage.geocoder import OpenCageGeocode
from key import key


#location tracking

pepnumber = phonenumbers.parse(numbers)
location = geocoder.description_for_number(pepnumber, "en")
print("Phone number location is:")
print(location)
#service provider tracking 
service_provider = phonenumbers.parse(numbers)
print(carrier.name_for_number(service_provider, "en"))

#location on map tracking 
geocoder = OpenCageGeocode(key)
query = str(location)
results = geocoder.geocode(query)
# print("Location on map is:")
# print(results)
#Latitude and Longitude of the said address


print("Latitude and Longitude of the said address:")
lat = results[0]['geometry']['lat']
lng = results[0]['geometry']['lng']

print(lat, lng)


myMap = folium.Map(location=[lat, lng], zoom_start=9)
folium.Marker([lat, lng], popup=location).add_to(myMap)
myMap.save("mylocation.html")