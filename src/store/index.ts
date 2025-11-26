import { configureStore } from "@reduxjs/toolkit";
import sampleCountsReducer from "./sampleCountsSlice";
import drugClassReducer from "./drugClassSlice";
import countryDrugClassReducer from "./countryDrugClassSlice";
import sourceSplitReducer from "./sourceSplitSlice";
import geographyReducer from "./geographySlice";
import stakeholderReducer from "./stakeholderSlice";
import patientJourneyReducer from "./patientJourneySlice";
import sentimentPieReducer from "./sentimentPieSlice";

export const store = configureStore({
  reducer: {
    sampleCounts: sampleCountsReducer,
    drugClassSplit: drugClassReducer,
    countryDrugClassMap: countryDrugClassReducer,
    sourceSplit: sourceSplitReducer,
    geographySplit: geographyReducer,
    stakeholderSplit: stakeholderReducer,
    patientJourney: patientJourneyReducer,
    sentimentPieData: sentimentPieReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
