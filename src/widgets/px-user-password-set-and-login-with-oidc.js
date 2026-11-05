import { PxUserOidcPasswordWidget } from '../base/px-user-oidc-password-widget.js';

export class PxUserPasswordSetAndLoginWithOidc extends PxUserOidcPasswordWidget {
    static widgetName = 'password-set-and-login-with-oidc';

    /**
     * @param {*} config
     * @return {*}
     * @memberof PxUserPasswordSetAndLoginWithOidc
     */
    configureWidget(config) {
        config.token = this.requireConfig('token');

        return super.configureWidget(config);
    }
}
