import axios from "axios";
import { defineStore } from "pinia";

export const useMessagesStore = defineStore('messages', {
    state: () => {
        return {
            page: 1,
            messages: [],
            isLoaded: false
        }
    },
    actions: {
        fetchMessages(roomSlug, page=1) {
            axios.get(`/rooms/${roomSlug}/messages?page=${page}`)
            .then((response) => {
                /**
                 * ...this.messagesで既存のメッセージを展開し、そのメッセージに...response.data.dataで
                 * this.messagesの後ろにメッセージを展開して繋げる
                 **/
                this.messages = [...this.messages, ...response.data.data];
                this.page = response.data.meta.current_page;
                this.isLoaded = true;
            });
        },
        fetchPreviousMessages(roomSlug) {
            this.fetchMessages(roomSlug, this.page + 1);
        },
        // payloadは引数名で投稿messageを表している
        storeMessage(roomSlug, payload) {
            axios.post(`/rooms/${roomSlug}/messages`, payload)
            .then((response) => {
                this.messages = [response.data.data, ...this.messages]
            });
        }
    },
    getters: {
        allMessages(state) {
            return state.messages;
        },
        getIsLoaded(state) {
            return state.isLoaded;
        },
    }
});
