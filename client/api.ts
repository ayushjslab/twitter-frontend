import {GraphQLClient} from "graphql-request"
import Cookies from "js-cookie";
const isClient = typeof window !== "undefined";

export const graphqlClient = new GraphQLClient("http://localhost:8000/graphql", {
    headers: {
        "Authorization": `Bearer ${isClient ? Cookies.get("_twitter_token_") : ""}`
    }
});