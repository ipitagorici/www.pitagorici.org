"use client"
import { createContext } from "react";
import { PastEvent } from "../../_types/PastEvent";

export const PastEventListContext = createContext<PastEvent[]>([])