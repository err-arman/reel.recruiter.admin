import { User } from "@/_app/gql-types/graphql";
import { atom } from "jotai";

export const userAtom = atom<User | null>(null);
