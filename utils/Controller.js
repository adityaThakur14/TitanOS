/**
 * Controller class to simulate TV remote control interactions
 * Uses keyboard events (arrow keys, Enter, Escape) to navigate web applications
 */
export class Controller {
    // Key mapping for remote control actions
    static KEYS = {
        UP: 'ArrowUp',
        DOWN: 'ArrowDown',
        LEFT: 'ArrowLeft',
        RIGHT: 'ArrowRight',
        OK: 'Enter',
        BACK: 'Escape'
    };

    // Default long-press duration in milliseconds
    static DEFAULT_LONG_PRESS_DURATION = 1200;

    constructor(page) {
        this.page = page;
    }

    /**
     * Press a key and release immediately
     * @param {string} key - The key to press
     */
    async press(key) {
        await this.page.keyboard.press(key);
    }

    /**
     * Hold down a key for a specified duration
     * @param {string} key - The key to hold
     * @param {number} duration - How long to hold in milliseconds
     */
    async holdKey(key, duration) {
        await this.page.keyboard.down(key);
        await this.page.waitForTimeout(duration);
        await this.page.keyboard.up(key);
    }

    // Navigation methods
    async up() {
        await this.press(Controller.KEYS.UP);
    }

    async down() {
        await this.press(Controller.KEYS.DOWN);
    }

    async left() {
        await this.press(Controller.KEYS.LEFT);
    }

    async right() {
        await this.press(Controller.KEYS.RIGHT);
    }

    // Interaction methods
    async ok() {
        await this.press(Controller.KEYS.OK);
    }

    async longOk(duration = Controller.DEFAULT_LONG_PRESS_DURATION) {
        await this.holdKey(Controller.KEYS.OK, duration);
    }

    async back() {
        await this.press(Controller.KEYS.BACK);
    }

    /**
     * Send a sequence of key presses
     * Useful for complex navigation patterns
     * @param {Array<string>} keys - Array of key names (e.g., ['RIGHT', 'DOWN', 'OK'])
     * @param {number} delay - Delay between key presses in milliseconds
     */
    async sequence(keys, delay = 100) {
        for (const key of keys) {
            const keyValue = Controller.KEYS[key] || key;
            await this.press(keyValue);
            if (delay > 0) {
                await this.page.waitForTimeout(delay);
            }
        }
    }
}
