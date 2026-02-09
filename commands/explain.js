const { exec } = require("child_process");

module.exports = (file) => {
  exec(
    `copilot chat "Explain this file, the errors inside it, and possible solutions: ${file}"`,
    (error, stdout) => {
      if (error) {
        console.error(error.message);
        return;
      }
      console.log(stdout);
    }
  );
};
