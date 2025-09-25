import random
import time
import os

# Colored text setup (works on most terminals)
RED = "\033[91m"
GREEN = "\033[92m"
YELLOW = "\033[93m"
BLUE = "\033[94m"
MAGENTA = "\033[95m"
CYAN = "\033[96m"
RESET = "\033[0m"
BOLD = "\033[1m"

# Slot symbols with gambling vibe
symbols = ["💎", "🔔", "🍀", "🎲", "🃏", "💰", "🎰", "♠️", "♥️", "♦️", "♣️"]

# Function to clear the screen
def clear():
    os.system('cls' if os.name == 'nt' else 'clear')

# Function for a better spinning effect
def spinning_effect(rounds=15):
    for _ in range(rounds):
        spin = [random.choice(symbols) for _ in range(3)]
        clear()
        print(RED + BOLD + "=" * 50 + RESET)
        print(RED + BOLD + "🔥 WELCOME TO SUSANT GAMBLING TERMINAL 🔥" + RESET)
        print(RED + BOLD + "=" * 50 + RESET)
        print("\nSpinning the reels... 🎰💨\n")
        print(f"{YELLOW}| {spin[0]} | {spin[1]} | {spin[2]} |{RESET}")
        time.sleep(0.1 + (_ * 0.01))  # Slows down at the end

    return spin

# Main game loop
while True:
    clear()
    print(RED + BOLD + "=" * 50 + RESET)
    print(RED + BOLD + "🔥 WELCOME TO SUSANT GAMBLING TERMINAL 🔥" + RESET)
    print(RED + BOLD + "=" * 50 + RESET)
    print("\n💰 Try your luck! Big prizes await! 💰\n")
    input(f"{CYAN}Press Enter to spin the slot machine...{RESET}")

    # Spin the reels with animation
    final_spin = spinning_effect()

    # Show Final Result
    clear()
    print(RED + BOLD + "=" * 50 + RESET)
    print(RED + BOLD + "🔥 SUSANT GAMBLING TERMINAL - FINAL RESULT 🔥" + RESET)
    print(RED + BOLD + "=" * 50 + RESET)
    print("\nYour spin result:\n")
    print(f"{GREEN}| {final_spin[0]} | {final_spin[1]} | {final_spin[2]} |{RESET}\n")

    # Winning Logic with combinations
    if final_spin[0] == final_spin[1] == final_spin[2]:
        print(RED + BOLD + "\n💎💎 JACKPOT!!! YOU WIN BIG!!! 💎💎\n" + RESET)
    elif final_spin[0] == final_spin[1] or final_spin[1] == final_spin[2] or final_spin[0] == final_spin[2]:
        print(YELLOW + BOLD + "\n⭐ Two matches! You win a small prize! ⭐\n" + RESET)
    else:
        print(BLUE + "\nNo matches, better luck next time!\n" + RESET)

    # Ask to play again
    choice = input(f"{MAGENTA}Spin again? (y/n): {RESET}").lower()
    if choice != 'y':
        print(GREEN + "\n🎲 Thanks for playing at SUSANT GAMBLING! Come back soon! 🎲\n" + RESET)
        break
