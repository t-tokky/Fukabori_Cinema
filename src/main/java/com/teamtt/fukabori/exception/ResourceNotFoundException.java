package com.teamtt.fukabori.exception;

// ユーザーからの入力値(GET, POST問わず)に不備がありデータが取得できなかったときに投げる
// 最初はこれだけでもいい
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }

    public static ResourceNotFoundException of (String resourceName, Object id) {
        return new ResourceNotFoundException(
            resourceName + "id: " + id + " が見つかりませんでした。"
        );
    }
}
