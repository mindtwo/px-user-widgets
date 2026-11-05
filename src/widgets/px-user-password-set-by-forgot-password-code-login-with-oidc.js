import { PxUserOidcPasswordWidget } from '../base/px-user-oidc-password-widget.js';

export class PxUserPasswordSetByForgotPasswordCodeLoginWithOidc extends PxUserOidcPasswordWidget {
    static widgetName = 'password-set-by-forgot-password-code-login-with-oidc';

    /**
     * @param {*} config
     * @return {*}
     * @memberof PxUserPasswordSetByForgotPasswordCodeLoginWithOidc
     */
    configureWidget(config) {
        config.forgotPasswordCode = this.requireConfig('forgotPasswordCode');
        config.username = this.requireConfig('username');

        return super.configureWidget(config);
    }
}
