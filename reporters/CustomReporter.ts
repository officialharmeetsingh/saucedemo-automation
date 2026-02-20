import { Reporter, TestCase, TestResult, FullResult } from '@playwright/test/reporter';

class CustomReporter implements Reporter {
    onBegin(config: any, suite: any) {
        console.log(`\n🚀 Starting Sauce Demo Automation Suite: ${suite.allTests().length} tests\n`);
    }

    onTestEnd(test: TestCase, result: TestResult) {
        const status = result.status.toUpperCase();
        const icon = status === 'PASSED' ? '✅' : '❌';
        console.log(`${icon} [${status}] ${test.title} (${result.duration}ms)`);

        if (result.error) {
            console.log(`   Error: ${result.error.message}`);
        }
    }

    onEnd(result: FullResult) {
        console.log(`\n🏁 Finished Suite: ${result.status.toUpperCase()}`);
    }
}

export default CustomReporter;
