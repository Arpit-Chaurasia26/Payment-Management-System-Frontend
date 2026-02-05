declare module 'vuex' {
  import { App } from 'vue';
  
  export * from 'vuex';
  
  export function createStore<S>(options: any): any;
}