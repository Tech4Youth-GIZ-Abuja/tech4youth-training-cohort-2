import random


def play_guessing_game(low=1, high=20):
    secret = random.randint(low, high)
    guesses = 0

    print(f"I'm thinking of a number between {low} and {high}.")

    while True:
        try:
            guess = int(input("Your guess: "))
        except ValueError:
            print("Please enter a valid number, not letters.")
            continue
            
        guesses += 1

        if guess < secret:
            print("Too low!")
        elif guess > secret:
            print("Too high!")
        else:
            print(f"Correct! You got it in {guesses} guesses.")
            break


if __name__ == "__main__":
    play_guessing_game()
