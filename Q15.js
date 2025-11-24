const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter countdown time in seconds: ", (time) => {
  let remaining = Number(time);

  console.log(`Countdown started for ${remaining} seconds...`);
  console.log("Press 's' anytime to stop the countdown.");

  const timer = setInterval(() => {
    remaining--;
    console.log(`Time left: ${remaining}s`);

    if (remaining <= 0) {
      clearInterval(timer);
      console.log("⏳ Countdown Complete!");
      rl.close();
    }
  }, 1000);

  rl.on("line", (input) => {
    if (input.trim().toLowerCase() === "s") {
      clearInterval(timer);
      console.log("⏹ Countdown stopped by user!");
      rl.close();
    }
  });

});
