import { createReducer, on } from '@ngrx/store';
import * as AssociateActions from '.././actions/associate.actions';

export interface AssociateState {
  associates: any[];  // Replace with proper typing if you have it
}

export const initialState: AssociateState = {
  associates: [],
};

export const associateReducer = createReducer(
  initialState,
  on(AssociateActions.loadAssociatesSuccess, (state, { associates }) => ({
    ...state,
    associates,
  })),
  // add more cases for add/update/delete if you want
);
