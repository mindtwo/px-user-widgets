<script setup lang="ts">
import type { PxUserWidgetEvent } from '~/composables/usePxUserWidget'

/**
 * <px-user-password-set-and-login-with-oidc> — sets the password for the token
 * from the mailed link, then logs in via Authorization Code + PKCE.
 *
 * No tokens reach the page: on success the iframe redirects to `redirect_uri`
 * with `code` and `state`, and /callback exchanges the code with `readPkce()`.
 */
const props = withDefaults(
    defineProps<{
        token: string
        containerId?: string
        minHeight?: string
        clientId?: string
        redirectUri?: string
        scope?: string
    }>(),
    { containerId: 'px-user-password-set-and-login-with-oidc', minHeight: '380px' },
)

const emit = defineEmits<{
    error: [event: PxUserWidgetEvent]
    reset: [event: PxUserWidgetEvent]
    mounted: [event: PxUserWidgetEvent]
}>()

const { appUrl, pxUser } = useRuntimeConfig().public

const el = ref<HTMLElement | null>(null)

const attrs = usePxUserWidgetAttrs(
    () => props.containerId,
    () => ({
        'data-token': props.token,
        'data-client-id': props.clientId ?? pxUser.clientId,
        'data-redirect-uri': props.redirectUri ?? `${appUrl}/callback`,
        'data-scope': props.scope ?? pxUser.scope,
    }),
)

const widgetKey = usePxUserWidgetKey(attrs)

// The generated emit overloads can't take a name chosen at runtime, so widen
// it once here rather than casting at every call.
const forwardEvent = emit as unknown as (name: string, event: PxUserWidgetEvent) => void

usePxUserWidgetEvents(el, ['error', 'reset', 'mounted'], forwardEvent)

defineExpose({ el, attrs })
</script>

<template>
    <PxWidgetHost :min-height="minHeight">
        <px-user-password-set-and-login-with-oidc ref="el" :key="widgetKey" v-bind="attrs" />
    </PxWidgetHost>
</template>
