const { exec } = require("child_process");

module.exports = (type, name) => {
  const prompt = `Generate a ${type} backend boilerplate named ${name} using best practices`;

  exec(`copilot chat "${prompt}"`, (error, stdout) => {
    if (error) {
      console.error(error.message);
      return;
    }
    console.log(stdout);
  });
};
