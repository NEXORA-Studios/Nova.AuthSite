<script setup lang="ts">
    import { onMounted } from "vue";
    import { useI18n } from "vue-i18n";
    import { useTheme } from "@/composables/useTheme";

    const { t, locale } = useI18n();
    const { matchTheme } = useTheme();

    onMounted(() => {
        // 处理语言
        const supportedLocales = ["zh-CN", "en-US"];
        let metaLang =
            document.querySelector('meta[name="lang"]')?.getAttribute("content") ||
            document.querySelector('meta[http-equiv="content-language"]')?.getAttribute("content") ||
            "en-US";
        const initialLocale = supportedLocales.includes(metaLang)
            ? metaLang
            : supportedLocales.includes(navigator.language)
              ? navigator.language
              : supportedLocales[0];
        locale.value = initialLocale!;
        document.title = "Nova.CL " + t("LoginSuccessful.Title");
    });

    // 完全加载完成钩子
    document.addEventListener("DOMContentLoaded", () => {
        setTimeout(() => {
            // 自动抹掉 code 参数以避免泄露
            const url = new URL(window.location.href);
            url.search = "";
            window.history.replaceState({}, "", url.toString());
            // 向 /close 发送一个请求关掉后端服务器
            fetch("/close", {
                method: "GET",
            });
        }, 1000);
    });
</script>

<template>
    <div class="hero min-h-screen" style="background-image: url(/assets/background.webp)">
        <div class="hero-overlay backdrop-blur-lg"></div>
        <div class="hero-content text-neutral-content text-center">
            <div class="max-w-xl">
                <div class="card w-xl bg-base-100 card-xl shadow-sm">
                    <div class="card-body">
                        <h2 class="card-title mb-5 -translate-2">
                            <img src="/assets/logo.webp" alt="Nova.CL" class="size-16 inline-block" v-if="matchTheme('light')" />
                            <img src="/assets/logodark.webp" alt="Nova.CL" class="size-16 inline-block" v-if="matchTheme('dark')" />
                            <span class="text-2xl font-bold">Nova.CL</span>
                        </h2>
                        <h1 class="mb-5 text-5xl font-bold">{{ $t("LoginSuccessful.Title") }}</h1>
                        <p class="mb-5 text-xl">
                            {{ $t("LoginSuccessful.Description") }}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped></style>
