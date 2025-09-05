declare module 'dom-to-pdf' {
  interface Options {
    filename?: string;
    overrideWidth?: number;
    jsPDF?: any;
  }
  
  function domToPdf(element: HTMLElement | null, options: Options, callback?: () => void): void;
  export = domToPdf;
}
