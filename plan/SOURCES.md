# Sources

Facts in this plan that can change were checked on 1 Dec 2026. The main sources:

| Topic | Source |
|---|---|
| Lemma itself (stack, flags, workflows, Money N296, tokens) | The `lemma` repository at `eadbef6` and branch `chat-91/N261-money` at `f85ab1a`, read only |
| MCP 2026-07-28 (stateless core, `resultType`, MRTR, deprecations) | [MCP 2026-07-28 changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog) · [Release post](https://blog.modelcontextprotocol.io/posts/2026-07-28/) · [Bringing MCP 2026-07-28 to Claude](https://claude.com/blog/bringing-mcp-2026-07-28-to-claude) |
| Supabase Auth as OAuth 2.1 server (beta, free on all plans, `client_id` claim, MCP use) | [OAuth 2.1 Server](https://supabase.com/docs/guides/auth/oauth-server) · [Getting started](https://supabase.com/docs/guides/auth/oauth-server/getting-started) · [MCP authentication](https://supabase.com/docs/guides/auth/oauth-server/mcp-authentication) |
| Supabase Free limits (500 MB, 5 GB egress, 500,000 function calls, Realtime quotas, pausing, no backups) | [Supabase pricing](https://supabase.com/pricing) · [Billing on Supabase](https://supabase.com/docs/guides/platform/billing-on-supabase) |
| GitHub Actions for private repositories ($12 Free, $18 Pro included compute) | [GitHub's plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans) |
| Android developer verification (30 Sep 2026 in four countries, 2027 globally, limited distribution for 20 devices, ADB exempt) | [Android developer verification](https://developer.android.com/developer-verification/guides) · [FAQ](https://developer.android.com/developer-verification/guides/faq) |
| Android 15 hides OTPs from notification listeners | [Android Authority: Android 15 blocks apps from reading 2FA codes](https://androidauthority.com/android-15-two-factor-authentication-codes-3492585) |
| Passkeys in GeckoView depend on Google's privileged-apps list | [Mozilla bug 1870436](https://bugzilla.mozilla.org/show_bug.cgi?id=1870436) |
| Swiggy MCP and Builders Club (three servers, invite-led access) | [Swiggy Builders Club](https://mcp.swiggy.com/builders) · [Builders Club docs](https://mcp.swiggy.com/builders/docs/) |
| GeckoView and Android Components (API, release channel, Maven) | [GeckoView documentation](https://mozilla.github.io/geckoview/) · [maven.mozilla.org](https://maven.mozilla.org/maven2/) |

Earlier research in the same session (Zomato's MCP, Gmail's 7-day refresh tokens for apps in testing, YouTube Data API quotas, Health Connect permissions, Android foreground-service types, HyperOS Autostart) is summarised in the documents where it is used. Treat every external fact as something to recheck when the item that depends on it starts.
