/// <reference types="vite/client" />
declare module '*.vue' {
    import { defineComponent } from "vue";
    const vueComponent = defineComponent<{}, {}, any>;
    export default vueComponent;
}