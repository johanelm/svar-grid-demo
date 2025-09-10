
/// <reference types="@sveltejs/kit" />

declare global {
  namespace App {
    interface PageData {
      user?: {
        id: number;
        name: string;
        role: string;
      };
    }
  }
}

export {};
