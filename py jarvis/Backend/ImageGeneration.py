import asyncio
from random import randint
from PIL import Image

from dotenv import dotenv_values
import requests
import os
from time import sleep


def get_key(file_path, key):
    """
    Helper function to fetch a key from the dotenv file.
    """
    config = dotenv_values(file_path)
    return config.get(key)


def open_images(prompt):
    folder_path = r"Data"
    prompt = prompt.replace(" ", "_")

    Files = [f"{prompt}{i}.jpg" for i in range(1, 5)]

    for jpg_files in Files:
        image_path = os.path.join(folder_path, jpg_files)

        try:
            img = Image.open(image_path)
            print(f"Opening image: {image_path}")
            img.show()
            sleep(1)

        except IOError:
            print(f"Unable to open image: {image_path}")

            API_URL = "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0"
            headers = {"Authorization": f"Bearer {get_key('.env', 'HuggingFaceAPIKey')}"}

            async def query(payload):
                response = await asyncio.to_thread(requests.post, API_URL, headers=headers, json=payload)
                return response.content

            async def generate_images(prompt: str):
                tasks = []

                for _ in range(4):
                    payload = {
                        "inputs": f"{prompt},quality=8k, sharpness=maximum,Ultra High details , high resolution,seed={randint(1,1000000)}",
                    }
                    task = asyncio.create_task(query(payload))
                    tasks.append(task)

                image_bytes_list = await asyncio.gather(*tasks)

                # Ensure the Data directory exists
                os.makedirs(folder_path, exist_ok=True)
                for i, image_bytes in enumerate(image_bytes_list):
                    with open(os.path.join(folder_path, f"{prompt.replace(' ', '_')}{i + 1}.jpg"), "wb") as f:
                        f.write(image_bytes)

            asyncio.run(generate_images(prompt))


def GenerateImage(prompt: str):
    asyncio.run(open_images(prompt))


while True:
    try:
        with open(r"Frontend\Files\ImageGENERATION.data", "r") as f:
            Data: str = f.read()

            prompt, Status = Data.split(",")

            if Status.strip() == "True":
                print("Generating Images")
                GenerateImage(prompt=prompt)

                with open(r"Frontend\Files\ImageGENERATION.data", "w") as f:
                    f.write("False,False")
                break
            else:
                sleep(1)

    except:
        pass