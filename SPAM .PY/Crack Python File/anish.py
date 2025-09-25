

try:
    import random, os, time, platform, ctypes
    from colorama import Fore, init, Style
except ImportError:
    input("Required modules are missing. Install them with 'pip install colorama' and run again.")
    os._exit(1)

init(autoreset=True)

banner_text = """
 ███████ ██    ██ ███████ ██    ██  █████  ███    ███  ██████   ██████   ██████ 
 ██      ██    ██ ██      ██    ██ ██   ██ ████  ████ ██       ██    ██ ██    ██
 ███████ ██    ██ █████   ██    ██ ███████ ██ ████ ██ ██   ███ ██    ██ ██    ██
      ██ ██    ██ ██       ██  ██  ██   ██ ██  ██  ██ ██    ██ ██    ██ ██    ██
 ███████  ██████  ███████   ████   ██   ██ ██      ██  ██████   ██████   ██████ 
"""

class SusantGambling:

    def __init__(self):
        self.clear_cmd = "clear"
        if platform.system() == "Windows":
            self.clear_cmd = "cls"
        # Expensive-themed symbols
        self.symbols = ["💎", "🪙", "💰", "🎰", "💵", "💳", "💷", "🏆", "👑", "⌚", "🏅", "🏦", "🥇", "🪙", "🔑", "💼"]
        self.color = Fore.RED + Style.BRIGHT
        self.total_spins = 0

    def clear(self):
        os.system(self.clear_cmd)

    def change_title(self, title):
        if platform.system() == "Windows":
            ctypes.windll.kernel32.SetConsoleTitleW(title)

    def header(self):
        self.clear()
        print(self.color + "=" * 70)
        print(self.color + "🔥 WELCOME TO SUSANT GAMBLING TERMINAL 🔥".center(70))
        print(self.color + "=" * 70 + "\n")
        print(Fore.CYAN + banner_text)
        print("\n💰 Spin the reels, test your luxury luck! Can you hit the JACKPOT? 💰\n")

    def spinning_animation(self):
        for speed in range(15):
            spin = [random.choice(self.symbols) for _ in range(3)]
            self.clear()
            print(self.color + "=" * 70)
            print(self.color + "🎰 SUSANT GAMBLING - LUXURY REELS SPINNING 🎰".center(70))
            print(self.color + "=" * 70 + "\n")
            print(f"{Fore.YELLOW}| {spin[0]} | {spin[1]} | {spin[2]} |")
            print("\nSpinning high stakes... 💸")
            time.sleep(0.1 + speed * 0.02)
        return spin

    def jackpot_message(self):
        messages = [
            "💎💎 ULTIMATE JACKPOT! You're now part of the elite! 💎💎",
            "👑 KING OF SUSANT GAMBLING! ALL HAIL THE JACKPOT WINNER! 👑",
            "🎉 You just unlocked the SUSANT FORTUNE VAULT! Massive Win! 🎉",
            "💰💰 LUXURY RUSH! JACKPOT RAINING MONEY! 💰💰"
        ]
        return random.choice(messages)

    def small_win_message(self):
        messages = [
            "💵 Not bad! You secured a shiny prize! 💵",
            "🎁 Two matches! Your luck's warming up! 🎁",
            "💳 Cha-ching! Small prize in the bag! 💳",
            "🪙 Double hit! Stack your coins! 🪙"
        ]
        return random.choice(messages)

    def result(self, spin):
        print("\nFinal Result:\n")
        print(f"{Fore.GREEN}| {spin[0]} | {spin[1]} | {spin[2]} |\n")
        
        if spin[0] == spin[1] == spin[2]:
            print(Fore.MAGENTA + Style.BRIGHT + self.jackpot_message())
        elif spin[0] == spin[1] or spin[1] == spin[2] or spin[0] == spin[2]:
            print(Fore.YELLOW + self.small_win_message())
        else:
            print(Fore.BLUE + "😢 No matches this time... Try again and claim the riches!")

    def main(self):
        while True:
            self.header()
            self.change_title(f"SUSANT GAMBLING TERMINAL | Total Spins: {self.total_spins}")
            input(Fore.MAGENTA + "Press ENTER to spin the luxury slot machine... 💼")
            final_spin = self.spinning_animation()
            self.clear()
            self.header()
            self.result(final_spin)
            self.total_spins += 1
            choice = input(Fore.CYAN + "\nSpin again? (y/n): ").lower()
            if choice != 'y':
                print(Fore.GREEN + "\nThank you for playing at SUSANT GAMBLING! 🎰 Wishing you wealth & success!\n")
                break

if __name__ == "__main__":
    game = SusantGambling()
    game.main()
