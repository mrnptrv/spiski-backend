export enum ErrorCode {
  ListNotFound = 'LIST_NOT_FOUND',
  ItemNotFound = 'ITEM_NOT_FOUND',
}

export const ErrorMessage = {
  [ErrorCode.ListNotFound]: (listId?: string) => {
    return listId 
      ? `List with ID ${listId} not found`
      : `List not found`;
  },
  [ErrorCode.ItemNotFound]: (itemId: string) => {
    return itemId
      ? `Item with ID ${itemId} not found`
      : `Item not found`;
  },
}
