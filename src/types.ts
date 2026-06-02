export type NotionFormData = {
    'name': string;
    'expenseDescription': string;
    'price': string;
    'tag': string;
    'riceQuantity': string;
    'ricePrice': string;
    'week': string;
}

export type InitialFilter = {
    'type': string;
    'category': string;
}

export interface Food {
    'id': string;
    'name': string;
    'price': string;
    'tag': string;
}

export interface Option {
    'id': string;
    'name': string;
    'color': string;
}

// export interface WeekOption {
//     'id': string;
//     'name': string;
//     'color': string;
// }