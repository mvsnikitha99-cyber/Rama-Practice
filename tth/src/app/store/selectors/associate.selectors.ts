import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromAssociate from '../reducers/associate.reducer';

export const selectAssociateState = createFeatureSelector<fromAssociate.State>(
  fromAssociate.associateFeatureKey
);
