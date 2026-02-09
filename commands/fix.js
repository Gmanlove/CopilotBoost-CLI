const { exec } = require("child_process");

module.exports = (file) => {
  exec(
    `copilot chat "Review this file and suggest fixes and improvements: ${file}"`,
    (error, stdout) => {
      if (error) {
        console.error(error.message);
        return;
      }
      console.log(stdout);
    }
  );
};
