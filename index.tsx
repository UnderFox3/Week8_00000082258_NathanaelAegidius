import { getPosts, postData } from "@/services/api";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Button,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Index() {
  const [posts, setPosts] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [postCount, setPostCount] = useState<number>(100);

  useEffect(() => {
    getAllPosts();
  }, []);

  const getAllPosts = () => {
    getPosts().then((res) => {
      if (res.status === 200) {
        setPosts(res.data);
        console.log(res.data);
      } else {
        console.log("Error");
      }
    });
  };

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

      setPosts((prev) => [...prev, newPost]);
      setPostCount(newId);
      setTitle("");
      setContent("");
    } catch (e) {
      console.error("Failed to add post: ", e);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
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
      <ScrollView>
        {posts.map((post) => (
          <Pressable
            key={post.id}
            style={{ padding: 10, borderWidth: 1 }}
            onPress={() =>
              router.push({
                pathname: "/postDetail",
                params: {
                  id: post.id,
                  userId: post.userId,
                },
              })
            }
          >
            <Text>Post Number: {post.id}</Text>
            <Text>Title: {post.title}</Text>
            <Text>Body: {post.body}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
