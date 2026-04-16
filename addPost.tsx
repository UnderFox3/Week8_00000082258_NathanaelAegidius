import { postData } from "@/services/api";
import React, { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function AddPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [postCount, setPostCount] = useState<number>(100);

  const handleAddPost = async () => {
    try {
      const result = await postData({
        title: title,
        body: content,
        userId: 1,
      });

      const newId = postCount + 1;
      const newPost = { ...result.data, id: newId };

      console.log("New Post Created: ", newPost);

      setPostCount(newId);
      setTitle("");
      setContent("");
    } catch (e) {
      console.error("Failed to add post: ", e);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontWeight: "bold", marginBottom: 10 }}>Add new post</Text>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
      />
      <TextInput
        placeholder="Content"
        value={content}
        onChangeText={setContent}
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
      />
      <Button title="Submit" onPress={handleAddPost} />
      <Text style={{ marginTop: 20 }}>Current Post Count: {postCount}</Text>
    </View>
  );
}
