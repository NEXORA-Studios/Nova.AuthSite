export function useTheme() {
    function getTheme() {
        const LIGHT_DEFAULT = "light";
        const DARK_DEFAULT = "dark";

        if (document.documentElement.hasAttribute("data-theme")) {
            return document.documentElement.getAttribute("data-theme")!;
        } else {
            return window.matchMedia("(prefers-color-scheme: dark)").matches ? DARK_DEFAULT : LIGHT_DEFAULT;
        }
    }

    return {
        getTheme,
        matchTheme: (theme: string) => getTheme().toLowerCase() === theme,
    };
}
