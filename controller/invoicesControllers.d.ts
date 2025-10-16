import { Invoice, Client } from '../Interface/interface.js';
export declare function fetchInvoices(token: string): Promise<Invoice[]>;
export declare function fetchClientById(token: string, clientId: number): Promise<Client | null>;
export declare function searchInvoices(token: string, query: string): Promise<Invoice[]>;
export declare function createInvoice(token: string, invoiceData: Partial<Invoice>): Promise<Invoice>;
//# sourceMappingURL=invoicesControllers.d.ts.map