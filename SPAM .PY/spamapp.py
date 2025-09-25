import tkinter as tk
from tkinter import ttk, messagebox
import pyautogui
import time

class SpamApp:
    def __init__(self, root):
        self.root = root
        self.show_splash_screen()

    def show_splash_screen(self):
        self.splash = tk.Toplevel(self.root)
        self.splash.overrideredirect(True) # Remove window decorations
        width = 400
        height = 200
        screen_width = self.splash.winfo_screenwidth()
        screen_height = self.splash.winfo_screenheight()
        x = (screen_width // 2) - (width // 2)
        y = (screen_height // 2) - (height // 2)
        self.splash.geometry(f'{width}x{height}+{x}+{y}')
        self.splash.configure(bg='lightblue')

        splash_label = tk.Label(self.splash, text="susant spam ai", font=("Arial", 24, "bold"), bg='lightblue', fg='navy')
        splash_label.pack(expand=True)

        # Close splash screen after 3 seconds and show main app
        self.splash.after(3000, self.create_main_window)

    def create_main_window(self):
        if self.splash:
            self.splash.destroy()
            self.splash = None

        self.root.title("Susant Spam AI")
        self.root.geometry("500x400")
        self.root.configure(bg='#f0f0f0') # Light gray background

        # Style
        style = ttk.Style()
        style.theme_use('clam') # Using a modern theme
        style.configure('TLabel', background='#f0f0f0', font=('Arial', 12))
        style.configure('TButton', font=('Arial', 12, 'bold'), padding=10)
        style.configure('TEntry', font=('Arial', 12), padding=5)
        style.map('TButton',
            foreground=[('active', 'white'), ('!disabled', 'white')],
            background=[('active', '#0056b3'), ('!disabled', '#007bff')]) # Blue button

        # Main frame
        main_frame = ttk.Frame(self.root, padding="20 20 20 20")
        main_frame.pack(expand=True, fill=tk.BOTH)

        # Title
        title_label = ttk.Label(main_frame, text="Spam Configuration", font=("Arial", 18, "bold"))
        title_label.pack(pady=(0, 20))

        # Form Frame
        form_frame = ttk.Frame(main_frame)
        form_frame.pack(pady=10)

        # Annoying Text Input
        ttk.Label(form_frame, text="Enter the text:").grid(row=0, column=0, padx=5, pady=5, sticky=tk.W)
        self.text_entry = ttk.Entry(form_frame, width=30)
        self.text_entry.grid(row=0, column=1, padx=5, pady=5)

        # Annoying Count Input
        ttk.Label(form_frame, text="Enter the count:").grid(row=1, column=0, padx=5, pady=5, sticky=tk.W)
        self.count_entry = ttk.Entry(form_frame, width=10)
        self.count_entry.grid(row=1, column=1, padx=5, pady=5, sticky=tk.W) # sticky W for count

        # Start Button
        self.start_button = ttk.Button(main_frame, text="Start Spamming", command=self.start_spamming)
        self.start_button.pack(pady=20)

        # Status/Log Area (interpreting "table type" for now)
        ttk.Label(main_frame, text="Log:", font=("Arial", 14, "bold")).pack(pady=(10,0), anchor=tk.W)
        self.log_text = tk.Text(main_frame, height=5, width=50, state=tk.DISABLED, font=("Courier New", 10), relief=tk.SOLID, borderwidth=1)
        self.log_text.pack(pady=5, fill=tk.X)


    def log_message(self, message):
        self.log_text.config(state=tk.NORMAL)
        self.log_text.insert(tk.END, f"{time.strftime('%H:%M:%S')} - {message}\n")
        self.log_text.see(tk.END)
        self.log_text.config(state=tk.DISABLED)

    def start_spamming(self):
        annoying_text = self.text_entry.get()
        try:
            annoying_count = int(self.count_entry.get())
        except ValueError:
            messagebox.showerror("Error", "Invalid input for count. Please enter a number.")
            self.log_message("Error: Invalid count input.")
            return

        if not annoying_text:
            messagebox.showwarning("Warning", "Text field cannot be empty.")
            self.log_message("Warning: Empty text field.")
            return

        if annoying_count <= 0:
            messagebox.showwarning("Warning", "Count must be a positive number.")
            self.log_message("Warning: Count not positive.")
            return

        self.log_message(f"Preparing to spam '{annoying_text}' {annoying_count} times.")
        self.root.iconify() # Minimize the app window
        time.sleep(1) # Give user time to switch to target window

        try:
            for i in range(annoying_count):
                pyautogui.typewrite(annoying_text)
                pyautogui.press("enter")
                self.log_message(f"Sent: '{annoying_text}' ({i+1}/{annoying_count})")
                time.sleep(0.1) # Small delay between writes, can be adjusted
            messagebox.showinfo("Success", f"Successfully spammed '{annoying_text}' {annoying_count} times.")
            self.log_message("Spamming completed successfully.")
        except Exception as e:
            messagebox.showerror("Error", f"An error occurred during spamming: {e}")
            self.log_message(f"Error during spamming: {e}")
        finally:
            self.root.deiconify() # Restore the app window

if __name__ == "__main__":
    root = tk.Tk()
    root.withdraw() # Hide the main window initially until splash is done
    app = SpamApp(root)
    root.mainloop()