import { PxUserBaseWidget } from '../base/px-user-base-widget';

export class PxUserPasswordSetAndLogin extends PxUserBaseWidget {
    static widgetName = 'password-set-and-login';

    successEventName = 'login';

    /**
     * Configure the widget with the necessary options.
     *
     * @param {*} config
     * @return {*}
     * @memberof PxUserPasswordSetAndLogin
     */
    configureWidget(config) {
        // Get the token from config
        const token = this.config('token');

        if (!token) {
            throw new Error(
                `Token is required for ${this.constructor.widgetName}`,
            );
        }

        config.token = token;
        config.showPasswordRules = true;
        config.icons = {
            togglePassword: {
                passwordOne: true,
                passwordTwo: true,
            },
        };

        return config;
    }
}
