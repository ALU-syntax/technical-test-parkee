package com.technicaltest.parkee.utils;

public final class FilenameUtils {
    private FilenameUtils() {}
    public static String extensionOf(String name) {
        if (name == null) return "";
        int dot = name.lastIndexOf('.');
        return dot >= 0 ? name.substring(dot) : "";
    }
}
