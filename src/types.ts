export type NotionFormData = {
    'name': string;
    'expenseDescription': string;
    'amount': string;
    'week': string;
}

// type Parent = {
//     'data_source_id': string;
//     'database_id': string;
//     'type': string;
// }

// type PageProperty = {
//     'id': string;
//     'in_trash': boolean;
//     'is_archived': boolean;
//     'parent': Parent;
// }

// export interface Food extends PageProperty {
//     'name': string;
//     'price': number;
// }

export interface Food {
    'id': string;
    'name': string;
    'price': number;
    'week': string;
}