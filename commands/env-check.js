const { exec } = require("child_process");

module.exports = (file) => {
  exec(
    `copilot chat "Analyze this environment file and suggest missing or insecure variables: ${file}"`,
    (error, stdout) => {
      if (error) {
        console.error(error.message);
        return;
      }
      console.log(stdout);
    }
  );
};
