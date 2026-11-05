import { createCustomElement, createWidgetElement } from './helper/index.js';
// Base
import { PxUserTokenWidget } from './base/px-user-token-widget.js';
// Special widgets
import { PxUserLogin } from './widgets/px-user-login';
import { PxUserLoginOidc } from './widgets/px-user-login-oidc';
import { PxUserActivateUserWithActivationCode } from './widgets/px-user-activate-user-with-activation-code';
import { PxUserActivateUserAndLogin } from './widgets/px-user-activate-user-and-login';
import { PxUserSetPasswordByForgotPasswordCodeAndLogin } from './widgets/px-user-set-password-by-forgot-password-code-and-login';
import { PxUserSetPassword } from './widgets/px-user-set-password';
import { PxUserPasswordSetAndLogin } from './widgets/px-user-password-set-and-login';
import { PxUserPasswordSetAndLoginWithOidc } from './widgets/px-user-password-set-and-login-with-oidc';
import { PxUserPasswordSetByForgotPasswordCodeLoginWithOidc } from './widgets/px-user-password-set-by-forgot-password-code-login-with-oidc';
import { PxUserEipConfig } from './widgets/px-user-eip-config.js';

// Login widget
createCustomElement('px-user-login', PxUserLogin);

createCustomElement('px-user-oidc', PxUserLoginOidc);

// Create custom element for forgot password
createWidgetElement('password-forgot', 'px-user-forgot-password');

// Create element for activate user
createWidgetElement('activate-user', undefined, PxUserTokenWidget);

// Alternative Email widget
createWidgetElement('alternative-email', undefined, PxUserTokenWidget);

// Create WidgetElement
createCustomElement(
    'px-user-activate-user-and-login',
    PxUserActivateUserAndLogin,
);

// Create WidgetElement for activation by code
createCustomElement(
    'px-user-activate-user-with-activation-code',
    PxUserActivateUserWithActivationCode,
);

// Create custom element for set password
createCustomElement(
    'px-user-set-password-by-forgot-password-code-and-login',
    PxUserSetPasswordByForgotPasswordCodeAndLogin,
);

// Confirm email widget
createWidgetElement(
    'confirm-new-email',
    'px-user-confirm-email',
    PxUserTokenWidget,
);

// Create custom element for set password
createCustomElement('px-user-set-password', PxUserSetPassword);

// Create custom element for set password and login
createCustomElement(
    'px-user-password-set-and-login',
    PxUserPasswordSetAndLogin,
);

// Set password and login via OIDC (redirects to redirect_uri with a code)
createCustomElement(
    'px-user-password-set-and-login-with-oidc',
    PxUserPasswordSetAndLoginWithOidc,
);

// Set password by forgot password code and login via OIDC
createCustomElement(
    'px-user-password-set-by-forgot-password-code-login-with-oidc',
    PxUserPasswordSetByForgotPasswordCodeLoginWithOidc,
);

createCustomElement('px-user-eip-config', PxUserEipConfig);
