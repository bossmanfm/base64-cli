const { Command } = require('commander');
const chalk = require('chalk');
const fs = require('fs');

const program = new Command();

program
  .name('b64')
  .description('Base64 encode/decode')
  .version('1.0.0');

program
  .command('encode [text]')
  .description('Encode to Base64')
  .option('-f, --file <file>', 'Encode file instead of text')
  .action((text, options) => {
    try {
      let input;
      if (options.file) {
        input = fs.readFileSync(options.file);
      } else if (text) {
        input = Buffer.from(text);
      } else {
        console.log(chalk.red('❌ Provide text or use -f for file'));
        return;
      }

      const encoded = input.toString('base64');
      console.log(encoded);
    } catch (error) {
      console.log(chalk.red(`❌ Error: ${error.message}`));
    }
  });

program
  .command('decode <text>')
  .description('Decode from Base64')
  .action((text) => {
    try {
      const decoded = Buffer.from(text, 'base64').toString('utf8');
      console.log(decoded);
    } catch (error) {
      console.log(chalk.red(`❌ Error: ${error.message}`));
    }
  });

program
  .command('url <text>')
  .description('URL-safe Base64 encode')
  .action((text) => {
    const encoded = Buffer.from(text).toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
    console.log(encoded);
  });

program.parse();
