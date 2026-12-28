"use client";
import { create } from "zustand";

// Le préchargement ne se joue qu'une fois, à la première ouverture de l'accueil.
export const useIntro = create(() => ({ finie: false }));
