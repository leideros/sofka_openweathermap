module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['src/steps/**/*.ts', 'src/support/**/*.ts'],
    paths: ['features/**/*.feature'],
    format: [
      'summary',
      'progress-bar',
      'html:target/cucumber-report.html',
      'json:target/cucumber-report.json'
    ],
    publishQuiet: true,
  }
};
