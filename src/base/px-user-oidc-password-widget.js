import { PxUserBaseWidget } from './px-user-base-widget.js';
import {
    DEFAULT_CHALLENGE_KEY,
    DEFAULT_STATE_KEY,
    DEFAULT_VERIFIER_KEY,
    generatePkce,
    storePkce,
} from '../helper/pkce.js';

/**
 * Base for the password-set widgets that log the user in via OIDC
 * (Authorization Code + PKCE).
 *
 * Unlike the classic "…AndLogin" widgets these never hand tokens to
 * `onSuccess`: once the password is set the iframe redirects the top-level
 * page to `redirect_uri` with `code` and `state`, and the callback page
 * exchanges the code. The verifier/state are stored with the same keys as
 * `<px-user-oidc>`, so the same callback (`readPkce()`) completes both flows.
 */
export class PxUserOidcPasswordWidget extends PxUserBaseWidget {
    successEventName = 'login';

    static showSuccessMessage = false;

    _generatedChallenge = null;
    _generatedState = null;

    async mountIFrame() {
        // A configured challenge means the host app manages its own verifier.
        if (!this.config('codeChallenge')) {
            await this.generateOwnPkce();
        }

        super.mountIFrame();
    }

    /**
     * Generate and persist a fresh PKCE pair + state for the callback page.
     */
    async generateOwnPkce() {
        const pkce = await generatePkce();

        storePkce(pkce, {
            verifierKey: this.config(
                'verifierStorageKey',
                DEFAULT_VERIFIER_KEY,
            ),
            stateKey: this.config('stateStorageKey', DEFAULT_STATE_KEY),
            challengeKey: this.config(
                'challengeStorageKey',
                DEFAULT_CHALLENGE_KEY,
            ),
        });

        this._generatedChallenge = pkce.challenge;
        this._generatedState = pkce.state;
    }

    /**
     * @param {*} config
     * @return {*}
     */
    configureWidget(config) {
        config.showPasswordRules = true;
        config.icons = {
            togglePassword: {
                passwordOne: true,
                passwordTwo: true,
            },
        };

        this.applyOidcRequest(config);

        return config;
    }

    /**
     * Add the authorization request parameters.
     *
     * @param {*} config
     */
    applyOidcRequest(config) {
        const clientId = this.config('clientId');

        if (!clientId) {
            throw new Error(
                `clientId is required for ${this.constructor.widgetName}`,
            );
        }

        config.client_id = clientId;
        config.redirect_uri = this.config(
            'redirectUri',
            window.location?.origin ?? '',
        );
        config.scope = this.config('scope', 'openid');

        const codeChallenge =
            this.config('codeChallenge') ?? this._generatedChallenge;

        // Never send a placeholder: an absent challenge is serialised as the
        // literal string "null" and silently disables PKCE.
        if (codeChallenge) {
            config.code_challenge = codeChallenge;
            config.code_challenge_method = this.config(
                'codeChallengeMethod',
                'S256',
            );
        }

        const state = this.config('state') ?? this._generatedState;
        if (state) {
            config.state = state;
        }
    }

    /**
     * Read a required config value or throw.
     *
     * @param {string} optionName
     * @return {*}
     */
    requireConfig(optionName) {
        const value = this.config(optionName);

        if (!value) {
            throw new Error(
                `${optionName} is required for ${this.constructor.widgetName}`,
            );
        }

        return value;
    }
}
